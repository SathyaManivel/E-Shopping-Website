import { Outlet } from "react-router-dom";

export default function PageLayoutComponent({children}) {
  return (
    <div className="layout">
      {children}
      <Outlet/>
    </div>
  )
}