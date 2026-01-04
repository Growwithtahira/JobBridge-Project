import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center'>
            <div className='flex flex-col gap-5 my-10'>
               
                <h1 className='text-5xl font-bold'>Search, Apply & <br /> Get Your <span className='text-yellow-400'>Dream Jobs</span></h1>
                <p className='text-gray-400'>Our platform helps employers find suitable candidates from their own area and enables job seekers to explore jobs close to home.

We focus on simplicity, transparency, and accessibility so that everyone — from freshers to experienced professionals — can find the right job without hassle.</p>
                <div className='flex w-[40%] shadow-lg border border-gray-300 pl-3 rounded-full items-center gap-4 mx-auto'>
                    <input
                        type="text"
                        
                        placeholder='Find your dream jobs'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full bg-black'

                    />
                    <Button onClick={searchJobHandler} className="rounded-r-full bg-yellow-400 text-black hover:bg-yellow-500">
                        <Search className='h-5 w-5' />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default HeroSection