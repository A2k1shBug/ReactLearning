import styles from "./Container.module.css";
function Container(props) {
  return <div classNameName={styles.containerModule}>{props.children}</div>;
}
export default Container;
