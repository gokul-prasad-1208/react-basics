import { Trash2 } from 'lucide-react';

function ShowList({ activityList, alteredList }) {
    function handleDelete(removeindex) {
        alteredList(prevItem => prevItem.filter((_, index)=>
            index !== removeindex))
    }
    return (
        <div className='grow bg-[#BEB4E8] p-2 rounded-md'>
            <p className='font-medium text-xl'>Today's Activity</p>
            {
                activityList.map((item, index) => (
                    <div className='flex justify-between' key={index}>
                        <p className=''>{index + 1},{item}</p>
                        <button>
                            <Trash2 size={20} color="red" onClick={() => handleDelete(index)} />
                        </button>
                    </div>
                ))
            }
        </div>
    )
}
export default ShowList