import { useEffect } from "react";

import ProgressBar from "./ProgressBar.js";

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    console.log("TIMER SET");
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER); // => 클린업 함수로 실행 취소(타이머 중지) 가능!

    return () => {
      // before unmount, re-render, or effect re-run
      console.log("Cleaning up timer");
      clearTimeout(timer);
    };
  }, [onConfirm]); // Js에서는 함수도 객체 => 컴포넌트 재실행되면 새로운 객체 생성됨
  //                                      => useCallback Hook 사용해서 방지 가능

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
