import React from 'react'
import { Button } from "@/components/ui/button"
import Image from 'next/image'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// IMAGES
import Aquadelle from '@/app/assets/images/aquadelle.png'
import APTechno from '@/app/assets/images/aptechno.png'
import SmartEmails from '@/app/assets/images/eminar.png'
import PortFolioRivas from '@/app/assets/images/portfolio_rivas.png'
import BookFloow from '@/app/assets/images/bookfloow.png'
import Link from 'next/link'


type ProjectType = {
    title: string;
    company: string | null;
    date: string;
    link: string | null;
    imageUrl: string | null;
}

export default function Projects() {

  const projects = [
        {
            title: "Aquadelle",
            company: "Dellepere Enterprises",
            date: "11/2022",
            link: 'https://aquadel-test.vercel.app/',
            imageUrl: Aquadelle,
        },
        
        {
            title: "AP-Tech Landing Page",
            company: 'AP-Techno Solutions',
            date: "09/2025",
            link: 'https://ap-tech.vercel.app/',
            imageUrl: APTechno,
        },
        {
            title: "Eminar | SmartEmails AI",
            company: null,
            date: "05/2025",
            link: 'https://smartemail-ai.vercel.app/',
            imageUrl: SmartEmails,
        },
       
        {
            title: "BookFloow",
            company: null,
            date: "08/2024",
            link: "https://bookfloow.vercel.app/",
            imageUrl: BookFloow,
        },
        {
            title: "Portfolio Santiago Rivas",
            company: null,
            date: "08/2024",
            link: "https://santiago-rivas.vercel.app/",
            imageUrl: PortFolioRivas,
        },
        {
            title: "Facebook Marketplace Scraper API",
            company: null,
            date: "08/2025",
            link: 'https://github.com/snowydevd/fb_mp_scraper_api',
            imageUrl: null,
        },
         {
            title: "Discord Bot with AI",
            company: null,
            date: "06/2024",
            link: 'github.com/snowydevd/discord-bot-ai',
            imageUrl: null,
        },
    ]

  return (
    <section className="flex flex-col mt-16">
        {projects.map((project, index) => (
            <Tooltip key={index}>
                <TooltipTrigger>
                    <div className="flex justify-start flex-col cursor-pointer bg-card border-b">
                        <div className="p-4 flex flex-col items-start items-center">
                        
                            <h3 className="text-lg font-semibold">{project.title}</h3>
                            {project.company ? <p className="text-sm text-muted-foreground">{project.company}</p> : <p className='text-sm text-muted-foreground'>FreeLance</p>}
                            <p className="text-sm text-muted-foreground">{project.date}</p>
                            <Link target='__blank' href={project.link || '#'} className="text-sm">{project.link}</Link>
                        </div>
                    </div>
                </TooltipTrigger>
                {project.link && (
                    <TooltipContent noStyle={true} className="w-auto">
                        {project.imageUrl ? <Image src={project.imageUrl} alt={project.title} width={500} height={300}/> : <p></p>}
                    </TooltipContent>
                )}
            </Tooltip>
        ))}
    </section>  
  )
}
