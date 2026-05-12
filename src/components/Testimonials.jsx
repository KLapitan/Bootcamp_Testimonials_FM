import { useEffect, useState } from "react"

const Testimonials  = () => {
const [testimonials,setTestimonials] = useState([])

const [itemIndex, setItemIndex] =useState(0)

let activeTestimony = testimonials?.[itemIndex]


useEffect(() => {
    const fetchTestimonial = async () => {
   ;

      try {
          const response = await fetch(import.meta.env.VITE_DATA_URL);
          if(!response.ok) {
            throw new Error ("Data was unsuccesfully failed!")
          }
          const data  = await response.json();
          setTestimonials(data.testimonials)
          console.log(data)
      } catch (error) {
        console.error("Please try again," ,error)
      }
    
    }

    fetchTestimonial()
},[])


const handleNext =() => {
setItemIndex( (prev) => (prev + 1) % testimonials.length )

}

//  
const handlePrevious = () => {
setItemIndex((prev) => (prev - 1 + testimonials.length ) % testimonials.length)
}

return(
<main  className="h-auto">
<section className="h-screen flex flex-col justify-between ">


<div className=" border  w-full h-100    flex justify-center items-center">
{/* background with image  */}
<div className="border w-90 h-auto relative">
    <picture>
    <img src="/images/pattern-bg.svg" alt="background" className=" w-full h-full" />
    
    </picture>
 

{/* holding the 2 picture with overflowidden to hide the one */}

<div className="absolute top-8 left-8 border h-70  w-70 place-self-center flex flex-row   shadow-lg">

      <img key={activeTestimony?.id} src={activeTestimony?.image} alt="logo.name" className="w-full h-full relative "/>
    
 <div className="absolute -bottom-8 left-10">
    <button className="w-15 h-15 bg-white  rounded-tl-full rounded-bl-full" onClick={handleNext}>next</button>
    <button className="w-15 h-15 bg-white rounded-br-full rounded-tr-full" onClick={handlePrevious}>prev</button>
  </div>
</div>
</div>

</div>

{/* the qoutaion with description */}
<div className="h-auto w-auto border">
    <div className="h-auto w-full flex flex-col border gap-4 text-center ">
  
    <p className="w-full text-lg tracking-wide" key={activeTestimony?.id}>
    {activeTestimony?.quote}

    </p>
    <span>{activeTestimony?.name}</span>
  
    </div>
</div>



{/* bottom design */}
<div className="border h-25 bg-[url('/images/pattern-curve.svg')] bg-no-repeat bg-contain">

</div>



</section>
</main>
)

}
export default Testimonials