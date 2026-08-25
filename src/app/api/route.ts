import { PrismaClient } from '@prisma/client'
import { NextRequest } from 'next/server';

const prisma = new PrismaClient()

export async function GET(req: NextRequest) {
    try {
        const isbn = req.nextUrl.searchParams.get("isbn");
        const orderBy = req.nextUrl.searchParams.get("orderBy");
        const order = req.nextUrl.searchParams.get("order");
        const search = req.nextUrl.searchParams.get("search");
        const page = req.nextUrl.searchParams.get("page");
        const usercode = req.nextUrl.searchParams.get("usercode");
        const rented = req.nextUrl.searchParams.get("rented");

        let options: any = {};

        if (isbn) {
            options.where = { isbn: isbn };
        }
        if (orderBy) {
            options.orderBsy = { [orderBy]: order || 'asc' };
        }
        if (search && (usercode==='false' || usercode==='')) {
            options.where = {
                OR: [
                    {
                        title: { contains: search }
                    },
                    {
                        isbn: { contains: search }
                    },
                    {
                        editor: { contains: search }
                    },
                    {
                        author: { contains: search }
                    },
                    {
                        cote: { contains: search }
                    },
                    {
                        section: { contains: search }
                    },
                    {
                        other_author: { contains: search }
                    },
                    {
                        agency: { contains: search }
                    },
                    {
                        type: { contains: search }
                    }
                ]
            };
        
        }
        
        if (usercode === 'true') {
            
            options.where = {
                AND : [{
                    by: search,
                    rented: true
                }]
            };
        }

        if (rented === 'true') {
            options.where = {
                AND : [{
                    rented: true
                }]
            };
        }

        if (page && parseInt(page) != 1) {
            options.skip = ( parseInt(page) -1 ) * 20;
            options.take = 20;
        } else {
            options.skip = 0;
            options.take = 20;
        }

        console.log(options);
        const response = await prisma.books.findMany(options);

        return new Response(JSON.stringify(response), { status: 201 });
    } catch (error: any) {
        return new Response(error, { status: 401 });
    }
}

export async function POST(request: Request) {
    const query = request.url.split(':').pop()?.split('?')
    if (!query) { return new Response ('invalid query', {status : 404}) }
    const ressource = query[1].split('=')
    switch(query[0]) {

        case 'users':
            switch(ressource[0]) {
                case 'register':
                    
                    // look in the body for the user infos
                    const body = await request.json()
                    console.log(body)
                    // generate a string with uppercase letters and numbers of length 6 
                    const code = Math.random().toString(36).replace(/[^a-z]+/g, '').substr(0, 6).toUpperCase()
                    const user = await prisma.user.create({
                        data: {
                            code : code,
                            username: body.username,
                            email: body.email,
                            role_id: 1,
                        }
                    })
                    
                    return new Response(JSON.stringify(user), { status: 200 })
            }
        }
    
}

