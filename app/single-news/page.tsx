import { Suspense } from "react";
import SingleNewsPage from "./singleNewsPage";
export default function Page() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SingleNewsPage />
        </Suspense>
    );
}