import styles from './Display.module.css';
function Display({initializerButton}) {
  return (
    <input type="text" 
    value={initializerButton}
    classNameName={styles.displayHolder} readOnly/>
  );
}
export default Display;