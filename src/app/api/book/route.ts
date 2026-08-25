import { PrismaClient } from '@prisma/client'
import { NextRequest } from 'next/server';

const prisma = new PrismaClient()

export async function GET(req: NextRequest, {params} : any) {
    
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        const book = await prisma.books.findUnique({
            where: {
              id: parseInt(id),
            },
        })
        return new Response(JSON.stringify(book), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })

}

export async function POST(req: NextRequest) {
    const body = await req.json()
    console.log(body)
    const book = await prisma.books.create({
        data: body
    })
    
    return new Response(JSON.stringify(book), { status: 200 })
}

export async function PUT(req: NextRequest, {params} : any) {

    const id = req.nextUrl.searchParams.get("id");
    if (id) {

        const body = await req.json()
        console.log(body)
        const book = await prisma.books.update({
            where: { id: parseInt(id)},
            data: body
        })
        
        return new Response(JSON.stringify(book), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })
}

export async function DELETE(req: NextRequest, {params} : any) {
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        
        const book = await prisma.books.delete({
            where: { id: parseInt(id) }
        })
        
        return new Response(JSON.stringify(book), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })
}