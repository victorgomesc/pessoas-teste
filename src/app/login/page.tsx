import SignUpCard from "@/components/AuthCard";


export default function Login(){
    return(
     <div
           className="flex items-center justify-center p-4"
           style={{
             backgroundImage: "url('/bg.jpeg')",
             backgroundSize: "cover",
             backgroundPosition: "center",
             backgroundRepeat: "no-repeat",
           }}
         >
           <SignUpCard />
         </div>
    )
}