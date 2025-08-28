"use client"
import LatesOrderItem from "@/components/order/LatesOrderItem";
import Logo from "@/components/ui/Logo";
import { OrderWithPorducts } from "@/src/types";
import useSWR from "swr";

export default function OrdersPage() {
  const url = '/orders/api'
  const fetcher = () => fetch(url).then(res => res.json()).then(data => data)
  const {data, error, isLoading} = useSWR<OrderWithPorducts[]>(url, fetcher, {
    refreshInterval: 1000,
    revalidateOnFocus: false
  })

  if(isLoading) return 'Cargando...'

  if(data) return (
    <>
        <h1 className="text-center mt-20 text-6xl font-black">Ordenes Listas</h1>

        <Logo />

        {data.length ? (  
            <div className="grid grid-cols-2 gap-5 max-w-5xl mx-auto mt-10">
                {data.map(order => (
                    <LatesOrderItem 
                        key={order.id}
                        order={order}
                    />
                ))}
            </div>
        ) : <p className="text-center my-10">No hay ordenes listas</p>}
    </>
  )
}
