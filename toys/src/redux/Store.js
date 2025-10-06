import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from './CounterSlice'


import FavSlice from './FavSlice'

export const store=configureStore(
    {
        reducer:{
            cart:CounterSlice,
            fav:FavSlice,

        }
    }
)
