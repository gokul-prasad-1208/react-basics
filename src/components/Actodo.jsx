import Header from './Header';
import Cards from './TodoCards';
import AddList from './AddList';
import { useLocation } from 'react-router';

//main component
function Actodo() {
    const location = useLocation();
    return (<div>
        <Header username={location.state.username}/>
        <div className='flex gap-10 mt-4 flex-wrap'>
            <Cards bgColor={"#8271D5"} title={"23"} description={"Chennai"} />
            <Cards bgColor={"#FC6764"} title={"20"} description={"December"} />
            <Cards bgColor={"#FDA30A"} title={"Built using"} description={"React"} />
        </div>
        <AddList/>
    </div>)
}
export default Actodo