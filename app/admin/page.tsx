import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { AdminDashboard } from '@/components/admin-dashboard'
import { getDesigns } from '@/app/actions/designs'

export default async function AdminPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  
  const adminEmail = process.env.ADMIN_EMAIL
  
  if (!session?.user) {
    redirect('/sign-in')
  }
  
  if (!adminEmail || session.user.email.toLowerCase() !== adminEmail.toLowerCase()) {
    redirect('/')
  }
  
  const result = await getDesigns()
  const designs = result.success ? result.designs : []

  return <AdminDashboard userName={session.user.name || session.user.email} initialDesigns={designs} />
}
