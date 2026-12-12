'use client'

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchItemStatusPage() {
    const [searchCode, setSearchCode] = useState("");
    const router = useRouter();

    function handleOnSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault(); 

        const trimmedCode = searchCode.trim();
        if (trimmedCode)
            router.push(`/status/${trimmedCode.toUpperCase()}`);
    }


    return (
        <>
            <h1>Search a Request's Status Here</h1>
            <form onSubmit={handleOnSubmit}>
                <label htmlFor="SearchCode">Enter a tracking code...</label>
                <input 
                    id="SearchCode" 
                    type="text" 
                    value={searchCode}
                    placeholder="search..."
                    onChange={ (e) => setSearchCode(e.target.value) } 
                /> 

                <input type="submit" value="Check Status" />
            </form>
        </>
    )


}