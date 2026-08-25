import { PrismaClient } from '@prisma/client'
import { NextRequest } from 'next/server';

const prisma = new PrismaClient()

export async function GET(req: NextRequest, {params} : any) {
    
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        const bookuser = await prisma.books.findMany({
            where: { 
                AND: [
                    { id: parseInt(id)},
                    { rented: true }
                ]
            }
        })
        return new Response(JSON.stringify(bookuser), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })

}

export async function POST(req: NextRequest) {
    const body = await req.json()
    const date = new Date();
    const date1s = new Date(new Date().setDate(date.getDate() + 7))
    if(body.book_id && body.user_code){
        const book = await prisma.books.update({
            where: {
                id : body.book_id
            },
            data: {
                rented : true,
                rented_on : date,
                available_on : date1s,
                by: body.user_code
            }
        })
        // const bookuser = await prisma.bookusers.create({
        //     data: body
        // })
        
        return new Response(JSON.stringify(book), { status: 200 })
    }
    
    return new Response('Erreur', { status: 400 })
}

export async function PUT(req: NextRequest, {params} : any) {
    const body = await req.json()
    console.log(body)
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        // const bookuser = await prisma.bookusers.findUnique({
        //     where: { id: parseInt(id) }
        // })
        const book = await prisma.books.findUnique({
            where: { id: parseInt(id) }
        })
        if(book?.available_on){
            const date1s = new Date(new Date().setDate(book.available_on.getDate() + 7))

            const bookupdate = await prisma.books.update({
                where: { id: parseInt(id) },
                data: { available_on : date1s }
            })
            
            return new Response(JSON.stringify(bookupdate), { status: 200 })
        }
        
    }
    
    return new Response('Erreur', { status: 400 })
    
}

export async function DELETE(req: NextRequest, {params} : any) {
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
        // const bookuser = await prisma.bookusers.findUnique({
        //     where: { id: parseInt(id) }
        // })

        const book = await prisma.books.update({
            where: { id: parseInt(id) },
            data: { 
                rented : false,
                by : null
            }
        })

        // const bookuserdelete = await prisma.bookusers.delete({
        //     where: { id: parseInt(id) }
        // })
        
        return new Response(JSON.stringify(book), { status: 200 })
    }

    return new Response('Erreur', { status: 400 })
}