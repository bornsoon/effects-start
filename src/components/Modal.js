import { forwardRef, useImperativeHandle, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

// const Modal = forwardRef(function Modal({ children }, ref) {
function Modal({ open, children }) {
  const dialog = useRef();

  useEffect(() => {
    // to synchronize some value to a DOM API
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    } // effect dependencies: state values or props that cause the component function to execute
    //                      + functions or context values that depend on or use state or props
  }, [open]); // not ref, objects built in the browser

  /* side effect로 처리하기
  useImperativeHandle(ref, () => {
    return {
      open: () => {
        dialog.current.showModal();
      },
      close: () => {
        dialog.current.close();
      },
    };
  });
  */

  return createPortal(
    <dialog className="modal" ref={dialog}>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}

export default Modal;
