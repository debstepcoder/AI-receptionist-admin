import { withAuth } from 'next-auth/middleware';

export default withAuth({
  callbacks: {
    authorized({ req, token }) {
      return token?.role === 'admin';
    },
  },
});

export const config = { 
  matcher: [
    '/dashboard/:path*',
    '/api/doctors/:path*',
    '/api/patients/:path*',
    '/api/bookings/:path*',
    '/api/reports/:path*'
  ]
};