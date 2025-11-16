import React, { useState } from "react";
import { movies } from "./data.js";


export const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCategory=(cat)=>{
    setMovieList(movies.filter((data)=>data.category==cat))
  }

  return (
    <>
  <div className="my-3 ">
    <button onClick={()=>setMovieList(movies)} type="button" class="btn btn-primary mx-3 ">All</button>
    <button onClick={()=>filterByCategory('Action')} type="button" class="btn btn-secondary mx-3 ">Action</button>
    <button onClick={()=>filterByCategory('Thriller')} type="button" class="btn btn-success mx-3 ">Thriller</button>
    <button onClick={()=>filterByCategory('Animation')} type="button" class="btn btn-danger mx-3 ">Animation</button>
    <button onClick={()=>filterByCategory('Horror')} type="button" class="btn btn-warning mx-3 ">Horror</button>
    <button onClick={()=>filterByCategory('Drama')} type="button" class="btn btn-info mx-3 ">Drama</button>
    <button onClick={()=>filterByCategory('Sci-Fi')} type="button" class="btn btn-light mx-3 ">Sci-
      fiction
    </button>
    

  </div>


    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
        width: '1300px',
        // backgroundColor:'#f5f5f5',
        margin: 'auto',
        textAlign:'center',
        marginTop:'3rem'

      }}>
      {movieList.map((data) => <div key={data.id} style={{ maxWidth: '250px', textAlign: 'center' }}>

        <div style={{ padding: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }} className="hover_effect">
          <img src={data.poster_path} alt="image" style={{ width: '250px', borderRadius: '10px', border: '1px solid yellow' }} />
        </div>

        <h5>{data.title}</h5>
        <p>{data.release_date}</p>
      </div>)}
    </div>
    </>
  )
}
