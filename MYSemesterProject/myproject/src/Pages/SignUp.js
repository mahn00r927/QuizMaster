import './SignUp.css';
export function SignUp() {
    return (
        <>
            <div className='sign-page'>
               <div className='container'>
               <h1 className='title'>
                    Sign Up
                </h1>
                <input type='text' placeholder='First Name'  className='inp'/>
                <input type='text' placeholder='Last Name' className='inp' />
                <input type='email' placeholder='Email' className='inp' />
                <input type='password' placeholder=' Password' className='inp' />
                <input type='password' placeholder=' Confirm Password' className='inp' />
                <button className='sign-btn' onClick={()=>
                    {
                        window.location.href='/guides'
                    }
                }>Sign Up</button>
               </div>
            </div>
        </>
    );
}
