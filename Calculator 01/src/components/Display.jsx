import styles from './Display.module.css';
function Display({initializerButton}) {
  return (
    <input type="text" 
    value={initializerButton}
    className={styles.displayHolder} readOnly/>
  );
}
export default Display;