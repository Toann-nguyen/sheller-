import { useNavigate } from "react-router-dom";

export const ErrorPage = () => {
  const navigator = useNavigate();
  // useEffect(() => {
  //   navigator('/warehouses/products_in_warehouse')
  // }, [])
  return (
    <div id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        {/* <i>{error.statusText || error.message}</i> */}
      </p>
    </div>
  );
}