import React from 'react'
import InputSection from './component/InputSection'
import StatusSection from './component/StatusSection'
import FilterBtnSection from './component/FilterBtnSection'
import ItemSection from './component/ItemSection'
import { Toaster } from 'sonner'

const App = () => {
  return (
    <div className='bg-white rounded-xl p-[30px] w-[420px]'>
      <h2 className='mt-0 text-center font-bold text-[24px]'>Todo App</h2>
      <InputSection/>
      <StatusSection/>
      <FilterBtnSection/>
      <ItemSection/>
      <Toaster position='bottom-right' />
    </div>
  )
}

export default App