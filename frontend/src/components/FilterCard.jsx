import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'

const fitlerData = [
    {
        fitlerType: "Location",
        array: ["Remote/Hybrid,Civil Lines", "D.D Puram", "Rajendra Nagar", "Kutubkhana/Market", "Parsakhera(ind.)","Bareilly Cantt"]
    },
    {
        fitlerType: "Job Role",
          array: [
            "Data Entry / Office",
            "Delivery / Field",
            "Teaching / Tutor",
            "Web Dev / IT",
            "Social Media / Design",
            "Hotel / Reception",
            "Technician / Repair"
        ]
    },
    {
        fitlerType: " Monthly Salary",
         array: [
            "0 - 10k (Intern/Part-time)",
            "10k - 25k (Entry Level)",
            "25k+ (Experienced)"
        ]
    },
]

const FilterCard = () => {
    const [selectedValue, setSelectedValue] = useState('');
    const dispatch = useDispatch();
    const changeHandler = (value) => {
        setSelectedValue(value);
    }
    useEffect(()=>{
        dispatch(setSearchedQuery(selectedValue));
    },[selectedValue]);
    return (
        <div className='w-full  p-3 rounded-md border border-white/10'>
            <h1 className='font-bold text-lg '>Filter Jobs</h1>
            <hr className='mt-3 border-white/20' />
            <RadioGroup value={selectedValue} onValueChange={changeHandler}>
                {
                    fitlerData.map((data, index) => (
                        <div>
                            <h1 className='font-bold text-lg'>{data.fitlerType}</h1>
                            {
                                data.array.map((item, idx) => {
                                    const itemId = `id${index}-${idx}`
                                    return (
                                        <div className='flex items-center space-x-2 my-2'>
                                            <RadioGroupItem value={item} id={itemId} className="border-white text-yellow-100" />
                                            <Label htmlFor={itemId}>{item}</Label>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard