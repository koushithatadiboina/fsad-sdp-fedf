import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { jobService } from '../../api/services'
import toast from 'react-hot-toast'
import { Send, Briefcase } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const JOB_TYPES = ['FULL_TIME','PART_TIME','INTERNSHIP','CONTRACT']

export default function PostJob() {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title:'', description:'', requirements:'', location:'',
    jobType:'FULL_TIME', minCTC:'', maxCTC:'', openings:'',
    skills:'', minCGPA:'', maxBacklogs:'', eligibleBranches:'',
    applicationDeadline:'', driveDate:''
  })

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true)
    try {
      await jobService.createJob({
        ...form,
        minCTC: form.minCTC ? parseFloat(form.minCTC) : null,
        maxCTC: form.maxCTC ? parseFloat(form.maxCTC) : null,
        openings: form.openings ? parseInt(form.openings) : null,
        minCGPA: form.minCGPA ? parseFloat(form.minCGPA) : null,
        maxBacklogs: form.maxBacklogs ? parseInt(form.maxBacklogs) : null,
      })
      toast.success('Job posted! Awaiting admin approval.')
      navigate('/employer/jobs')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job')
    } finally { setSaving(false) }
  }

  const F = ({ label, name, type='text', placeholder='', required=false, as='input', options=[] }) => (
    <div className="form-group">
      <label className="form-label">{label}{required && ' *'}</label>
      {as === 'textarea'
        ? <textarea className="form-input" placeholder={placeholder} rows={4}
            value={form[name]} onChange={set(name)} required={required} />
        : as === 'select'
        ? <select className="form-input" value={form[name]} onChange={set(name)}>
            {options.map(o => <option key={o} value={o}>{o.replace(/_/g,' ')}</option>)}
          </select>
        : <input type={type} className="form-input" placeholder={placeholder}
            value={form[name]} onChange={set(name)} required={required} />}
    </div>
  )

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Post a New Job</h1>
        <p className="page-subtitle">Fill in the details. Job will be reviewed before going live.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid-2" style={{ gap:24, marginBottom:24 }}>
          {/* Left */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div className="card">
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                <Briefcase size={16} /> Basic Information
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <F label="Job Title" name="title" placeholder="Software Engineer" required />
                <F label="Job Type" name="jobType" as="select" options={JOB_TYPES} />
                <F label="Location" name="location" placeholder="Bangalore, India" />
                <F label="Number of Openings" name="openings" type="number" placeholder="5" required />
                <F label="Application Deadline" name="applicationDeadline" type="date" required />
                <F label="Drive / Interview Date" name="driveDate" type="date" />
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:18 }}>Compensation</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <F label="Min CTC (LPA)" name="minCTC" type="number" placeholder="3.0" />
                <F label="Max CTC (LPA)" name="maxCTC" type="number" placeholder="6.0" />
              </div>
            </div>
          </div>

          {/* Right */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            <div className="card">
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:18 }}>Job Details</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <F label="Job Description" name="description" as="textarea" placeholder="Describe the role..." required />
                <F label="Requirements" name="requirements" as="textarea" placeholder="List key requirements..." />
                <F label="Required Skills" name="skills" placeholder="Java, Spring Boot, MySQL (comma separated)" />
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize:15, fontWeight:700, marginBottom:18 }}>Eligibility Criteria</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <F label="Minimum CGPA" name="minCGPA" type="number" placeholder="6.0" />
                <F label="Max Backlogs Allowed" name="maxBacklogs" type="number" placeholder="0" />
                <F label="Eligible Branches" name="eligibleBranches" placeholder="CSE, ECE, IT (comma separated)" />
              </div>
            </div>
          </div>
        </div>

        <div style={{ display:'flex', gap:12 }}>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            <Send size={16} /> {saving ? 'Posting...' : 'Post Job'}
          </button>
          <button type="button" className="btn btn-outline btn-lg" onClick={() => navigate('/employer/jobs')}>
            Cancel
          </button>
        </div>
      </form>
    </DashboardLayout>
  )
}
