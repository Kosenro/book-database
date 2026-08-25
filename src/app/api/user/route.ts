import { PrismaClient } from '@prisma/client'
import { NextRequest } from 'next/server';

const prisma = new PrismaClient()

export async function GET(req: NextRequest, {params} : any) {
    const id = req.nextUrl.searchParams.get("id");
    const code = req.nextUrl.searchParams.get("code");
    if (id) {

        const user = await prisma.user.findUnique({
            where: {
            id: parseInt(id),
            },
        })

        return new Response(JSON.stringify(user), { status: 200 })
    }

    if (code) {

        const user = await prisma.user.findMany({
            where: {
            code: code,
            },
        })

        return new Response(JSON.stringify(user), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        console.log(body)
        let code = '';
        let bOk = true
        while(bOk){
            code = Math.random().toString(36).replace(/[^a-z]+/g, '').substr(0, 6).toUpperCase()
            const exist = await prisma.user.findMany({
                where : { code: code }
            })
            if (exist.length === 0) {
                bOk = false
            }
        }

        const user = await prisma.user.create({
            data: {
                code : code,
                username: body.username,
                email: body.email,
                role_id: body.role_id,
            }
        })
        
        return new Response(JSON.stringify(user), { status: 200 })
    } catch (error) {
        return new Response(JSON.stringify(error), { status: 401 })
    }
        
}

export async function PUT(req: NextRequest, {params} : any) {
    const body = await req.json()
    console.log(body)
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        const user = await prisma.user.update({
            where: { id: parseInt(id) },
            data: body
        })

        return new Response(JSON.stringify(user), { status: 200 })
    }
    
    return new Response('Erreur', { status: 400 })
    
}

export async function DELETE(req: NextRequest, {params} : any) {
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        const user = await prisma.user.delete({
            where: { id: parseInt(id) }
        })
    
        return new Response(JSON.stringify(user), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })
}