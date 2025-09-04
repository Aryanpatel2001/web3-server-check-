"use client"
import { type Metadata } from 'next'
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

export function AppBar(){
    return (
        <div className="flex justify-between item-center p-4">
            <div>Dpin Uptime</div>
            <div>
                <SignedOut>
                <SignInButton/>
                <SignUpButton/>
                </SignedOut>
                <SignedIn>
                <UserButton />
                </SignedIn>
            </div>
        </div>
    )
}