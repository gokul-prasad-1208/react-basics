import { useSearchParams } from 'react-router';

function Landing(){
    const [searchParams] = useSearchParams();
     const name = searchParams.get('name');
    return (
        <h1>Welcome {name},Landing Page</h1>
    )
}
export default Landing