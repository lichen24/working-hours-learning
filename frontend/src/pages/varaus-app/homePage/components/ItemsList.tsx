import { varausAppService } from "@/services/API/varaus-app"
import { ReservableType } from "@/types/varaus-app/enums"
import { Reservable } from "@/types/varaus-app/responses"
import { useEffect, useState } from "react"
import MyBookingsPage from "../../myBookingsPage/MyBookingsPage"
import ReservableCardList from "./ReservableCardList"

interface Props {
  type: ReservableType
}

const ItemsList = (props: Props) => {
  const [items, setItems] = useState<Reservable[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (props.type === "Reservations") {
      setItems([])
    } else {
      const fetchItems = async () => {
        const response = await varausAppService.getAllReservable(props.type)
        setItems(response!)
        setLoading(false)
      }
      fetchItems()
    }
  }, [props])
  if (props.type === "Reservations") {
    return <MyBookingsPage />
  } else {
    return (
      <ReservableCardList
        reservables={items}
        loading={loading}
        reservableType="Item"
      />
    )
  }
}
export default ItemsList
