import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ProfilePic from '@/app/assets/images/portrait.jpeg'
// import { Button } from '../ui/button'
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"

export default function FixedCard() {
  return (
    <div className='sticky top-32 w-full h-fit mb-6 md:mb-0 flex flex-col md:justify-start justify-center space-y-3'>
        <Image src={ProfilePic} alt="Profile Picture" className="" width={300}/>
        <h1 className='text-2xl font-bold'>Lautaro Chini Peyran.</h1>
        <h3>Full Stack Developer</h3>
        <Link href={'mailto:lautarochinikiba@gmail.com'} className='hover:underline'>lautarochinikiba@gmail.com</Link>
        {/* <div className='mt-3'>
            <ul>
                <li>
                    <Button variant={'link'} size={'sm'}></Button>
                     <Dialog>
                        <DialogTrigger className='text-md hover:underline'>lautarochinikiba@gmail.com</DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                            <DialogTitle>Are you absolutely sure?</DialogTitle>
                            <DialogDescription>
                                This action cannot be undone. This will permanently delete your account
                                and remove your data from our servers.
                            </DialogDescription>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>
                </li>
                <li></li>
                <li></li>
            </ul>
        </div> */}

       
    </div>
  )
}
