import { connectToDatabase } from '@/lib/db/connection';
import { User } from '@/lib/db/models';
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import NextAuth from 'next-auth/next';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          console.log('Authorizing user:', credentials?.username);
          await connectToDatabase();
          console.log('Database connected');
          
          const user = await User.findOne({ username: credentials?.username });
          console.log('User found:', !!user);
          
          if (!user) {
            console.log('No user found with username:', credentials?.username);
            throw new Error('Invalid username or password');
          }

          const isValid = await bcrypt.compare(credentials?.password || '', user.password);
          console.log('Password valid:', isValid);
          
          if (!isValid) {
            console.log('Invalid password for user:', credentials?.username);
            throw new Error('Invalid username or password');
          }

          console.log('Authentication successful for:', user.username);
          return {
            id: user._id.toString(),
            name: user.username,
            role: user.role
          };
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role;
      }
      return session;
    }
  }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };