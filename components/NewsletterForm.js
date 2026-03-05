// import { useState } from "react";

// export default function NewsletterForm() {

//   const [email,setEmail]=useState("");
//   const [error,setError]=useState("");
//   const [success,setSuccess]=useState(false);

//   function handleSubmit(e){
//     e.preventDefault();

//     if(!email.includes("@")){
//       setError("Invalid email");
//       return;
//     }

//     setError("");
//     setSuccess(true);
//   }

//   if(success){
//     return <p data-testid="newsletter-success">Subscribed!</p>
//   }

//   return(
//     <form data-testid="newsletter-form" onSubmit={handleSubmit}>

//       <input
//         data-testid="newsletter-email"
//         value={email}
//         onChange={(e)=>setEmail(e.target.value)}
//       />

//       <button data-testid="newsletter-submit">
//         Subscribe
//       </button>

//       {error && <p data-testid="newsletter-error">{error}</p>}

//     </form>
//   )
// }


import { useState } from "react";

export default function NewsletterForm() {

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      setError("Invalid email");
      return;
    }

    setError("");
    setSuccess(true);
  }

  if (success) {
    return <p data-testid="newsletter-success">Subscribed successfully!</p>;
  }

  return (
    <form data-testid="newsletter-form" onSubmit={handleSubmit}>

      <input
        data-testid="newsletter-email"
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button data-testid="newsletter-submit">
        Subscribe
      </button>

      {error && (
        <p data-testid="newsletter-error">{error}</p>
      )}

    </form>
  );
}