import React from 'react'

const Search = ({search,setSearch,handlesearch}) => {
  return (
    <form className="searchForm" onSubmit ={handlesearch}>
        <input 
        type="text"
        placeholder="Search items..."
        className="search-input"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}

        />
    </form>
  )
}

export default Search