import { Suspense } from "react";
import UpdatePost from "./updateNews";

export default function NewPost() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <UpdatePost />
        </Suspense>
    );
}