import { useState } from "react";

const NewComponent = (props) => { 

    const [selectedValue, setSelectedValue] = useState("");
    
    const HandleClicked = (event) => {
        event.preventDefault();
        setSelectedValue(event.target.currentSelected.value);
    }

    const currentArray = props.currentArray;
    return (
        <>
         <form onSubmit={HandleClicked}>
            <select name="currentSelected">
                {currentArray.map((item, index) => (
                    <option value={item}>
                        {item}
                    </option>
                ))}
            </select>
            <button type="submit">Нажать</button>
         </form>
         <p>Текущее выбранное значение в списке: {selectedValue}</p>
        </>
    )
}

export default NewComponent;