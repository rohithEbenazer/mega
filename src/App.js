
import Header from "./Header";
import Content from "./Content";
 import Footer from "./Footer";
 import {useState,useEffect} from 'react';
 import AddItem from "./AddItem";
 import './App.css';
 import Search from "./Search";
function App() {
const APIURL="http://localhost:3500/items"

const [items, setItems] = useState(() => (
   []
));


const[newItem,setNewItem]=useState("");
const[search,setSearch]=useState("");
// const handleCheckbox = id => { console.log(id); }
useEffect(()=>{
  const fetchdata=async()=>{
    try{
    const response=await fetch(APIURL);
    if(!response.ok) throw new Error("data not fetch correctlyy");
    const ListItems=await response.json()
    console.log(ListItems)   
    setItems(ListItems) 
    }
    catch(err){
      console.log(err.message)
    }
  }
  (async ()=>{ await fetchdata()})()
},[]
)
const handleCheckbox=(id)=>{
   console.log(id);
  const ListItem=items.map((item)=>
     item.id===id?{...item, checked:!item.checked}:item);
    setItems(ListItem);


};
const addNewItem=(item)=>{
  const ListItems={
    id:items.length ? items[items.length - 1].id + 1 : 1,
    checked:false,
    content:item
  }
  const listItem=[...items,ListItems];
  setItems(listItem);
  localStorage.setItem("todo-list",JSON.stringify(listItem));  
}

const deleteItem=(id)=>{
  console.log(id);
   const listItem=items.filter((item)=>item.id!==id);
   setItems(listItem);
   localStorage.setItem("todo-list",JSON.stringify(listItem));
};
const handleSubmit=(e)=>{
  e.preventDefault();
console.log(newItem);
if(!newItem) return;
setNewItem("");
addNewItem(newItem);
}
const handlesearch=(e)=>{
  e.preventDefault();
  if(!search) return;
  setSearch("");
}
  
 return (
    <div>
      <Header />
      <AddItem newItem={newItem}
               setNewItem={setNewItem} 
               handleSubmit={handleSubmit}/>
      <Search search={search}
              setSearch={setSearch}
              handlesearch={handlesearch}/>
      <Content items={items.filter(item=>item.content.toLowerCase().includes(search.toLowerCase()))}
              handleCheckbox={handleCheckbox}
              deleteItem={deleteItem}/>
       <Footer text="hello hi" length={items.length}/> 
     
    </div>
    
  );
}

export default App;
