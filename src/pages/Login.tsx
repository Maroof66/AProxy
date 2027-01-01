import {useState,type FormEvent} from 'react'
import {ArrowLeft,Eye,EyeOff,KeyRound,Mail,ShieldCheck} from 'lucide-react'
import {Link,useNavigate,useParams} from 'react-router-dom'
import {supabase,isSupabaseConfigured} from '../lib/supabase'
import {useAuth} from '../contexts/AuthContext'
import type {AppRole} from '../types/database'

export function Login(){
  const {role:roleParam}=useParams()
  const role=(roleParam==='faculty'?'faculty':'student') as AppRole
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [showPassword,setShowPassword]=useState(false)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const navigate=useNavigate()
  const {refreshProfile}=useAuth()

  const submit=async(event:FormEvent)=>{
    event.preventDefault()
    setError('')
    if(!supabase){
      setError('Supabase is not configured. Add the project URL and anon key to .env.local.')
      return
    }
    setBusy(true)
    try{
      const {data,error:authError}=await supabase.auth.signInWithPassword({email:email.trim(),password})
      if(authError)throw authError
      const {data:profileData,error:profileError}=await supabase.from('profiles').select('role').eq('id',data.user.id).maybeSingle()
      if(profileError)throw profileError
      // The generated lightweight database type can infer maybeSingle() as never;
      // validate the runtime role explicitly before using it for navigation.
      const profileRole=(profileData as unknown as {role:AppRole}|null)?.role
      if(!profileRole)throw new Error('No AProxy profile is linked to this account. Contact your department administrator.')
      if(profileRole!==role&&profileRole!=='admin'){
        await supabase.auth.signOut()
        throw new Error(role==='faculty'?'This account is not authorised for faculty access.':'This account is not registered for student access.')
      }
      await refreshProfile()
      navigate(profileRole==='faculty'||profileRole==='admin'?'/faculty':'/student',{replace:true})
    }catch(err){
      setError(err instanceof Error?err.message:'Unable to sign in. Please try again.')
    }finally{
      setBusy(false)
    }
  }

  return <main className="auth-shell">
    <Link to="/" className="back-link"><ArrowLeft size={17}/> Back to AProxy</Link>
    <section className="auth-card">
      <div className="auth-symbol">{role==='faculty'?<ShieldCheck size={25}/>:<KeyRound size={25}/>}</div>
      <div className="eyebrow">{role==='faculty'?'FACULTY PORTAL':'STUDENT PORTAL'}</div>
      <h1>{role==='faculty'?'Welcome, faculty.':'Welcome back.'}</h1>
      <p className="auth-subtitle">{role==='faculty'?'Sign in with your department-approved faculty account.':'Sign in to view your personal attendance.'}</p>
      {!isSupabaseConfigured&&<div className="inline-warning">Supabase connection is not configured yet. Add your environment variables to enable sign-in.</div>}
      <form onSubmit={submit} className="auth-form">
        <label>Institutional email<div className="input-wrap"><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@college.edu" autoComplete="username" required/></div></label>
        <label>Password<div className="input-wrap"><KeyRound size={17}/><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/><button className="icon-button" type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        {error&&<div className="form-error" role="alert">{error}</div>}
        <button className="primary-button" disabled={busy||!isSupabaseConfigured}>{busy?'Signing in…':'Sign in securely'} <ArrowLeft className="button-arrow" size={17}/></button>
      </form>
      <p className="auth-footnote">{role==='faculty'?'Faculty accounts are provisioned by an authorised administrator. Student self-registration cannot grant faculty privileges.':'Use the institutional email registered by your department.'}</p>
    </section>
  </main>
}
