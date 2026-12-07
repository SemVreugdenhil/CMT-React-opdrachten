import { useState } from "react";
import menu from '../data.js'
import MenuItem from '../components/MenuItem.jsx';

const MenuList = () => {
      const [gerechten , setGerechten] = useState(menu);
    
      return (  

        <section>
        {gerechten.map((gerecht) => (
          <MenuItem key={gerecht.id} title={gerecht.title} category={gerecht.category} price={gerecht.price} img={gerecht.img} desc={gerecht.desc}/>
        ))}
      </section>
      );
}
 
export default MenuList;