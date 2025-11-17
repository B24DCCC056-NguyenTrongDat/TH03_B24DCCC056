import React, { createContext, useReducer, useContext, useEffect } from "react";
import { Product } from "../types/Product";
import { initialProducts } from "../data/initialProducts";

type Action =
  | { type: "ADD"; payload: Product }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: number }
  | { type: "SET"; payload: Product[] };

interface State {
  products: Product[];
}

const ProductContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({ state: { products: [] }, dispatch: () => null });

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD":
      return { products: [...state.products, action.payload] };
    case "UPDATE":
      return {
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE":
      return {
        products: state.products.filter((p) => p.id !== action.payload),
      };
    case "SET":
      return { products: action.payload };
    default:
      return state;
  }
};

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { products: [] });

  useEffect(() => {
    dispatch({ type: "SET", payload: initialProducts });
  }, []);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
