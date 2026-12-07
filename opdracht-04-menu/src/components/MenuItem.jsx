const MenuItem = ({title, price, img, desc}) => {
    return (  
            <section>
                <img src={img} alt={'Cover van ${title}'} />
                <h2>{title}</h2>
                <h3>€{price}</h3>
                <p>{desc}</p>
            </section>
    ); 
}
 
export default MenuItem;