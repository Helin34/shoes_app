import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { useParams } from 'react-router-dom'
import api from '../../api';
import type  { Shoe } from '../../types';
import Loader from '../../components/loader';
import Error from '../../components/error';
import Images from './Images';
import Head from './Head';
import Color from './Color';
import Size from './Size';
import Foot from './Foot';

const Detail = () => {
 const {id}= useParams();

const { isLoading, error, data } = useQuery<Shoe>({
  queryKey: ["shoe", id],
  queryFn: () =>
    api.get(`/shoes/${id}`).then((res) => res.data),
});

if(isLoading) return <Loader/>;
if(error) return <Error info={error.message} refetch={refetch}/>;

if(!data) return;
  return (
    <section className='mt-8 grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-4'>
      <div className='xl:col-span-2'>
        <Images images={data?.picture}/>
      </div>

      <div className='flex flex-col gap-8'>
          <Head data={data}/>
          <Color data={data}/>
          <Size data={data}/>
          <Foot data={data}/>

      </div>
    </section>
  )
}

export default Detail
