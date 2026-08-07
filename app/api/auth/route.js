import connectDB from "../../../database/connectDB";
import Admin from "../../../model/Admin";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req) {
    try {
        // connect to Database
        await connectDB();
        // extract Form Data
        const formdata = await req.formData();

        const name = formdata.get("name");
        const email = formdata.get("email");
        const username = formdata.get("username");
        const password = formdata.get("password");
        const type = formdata.get("type");

        const admin = await Admin.findOne({ username: username });
        // User Registration 
        if (type == "register") {
            if (admin) {
                return NextResponse.json(
                    { message: "Username Already Exists" },
                    { status: 409 }
                )
            }

            await Admin.create({
                name,
                email,
                username,
                password
            })

            return NextResponse.json(
                { message: "registration succesful" },
                { status: 201 }
            )
        }

        // User Login
        if (type == "login") {

            if (!admin) {
                return NextResponse.json(
                    { message: "Username does not exist" },
                    { status: 401 }
                )
            }

            const isPasswordCorrect = await admin.comparePassword(password);

            if (!isPasswordCorrect) {
                return NextResponse.json(
                    { message: "Invalid Credentials" },
                    { status: 401 }
                )
            }

            const token = admin.createJWT();

            const cookieStore = await cookies();

            cookieStore.set("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 60 * 60 * 24 * 7,
            });


            return NextResponse.json(
                { message: "log in successful", username: username },
                { status: 200 }
            )
        }


    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { message: "Internal Server Error" },
            { status: 500 }
        );
    }
}