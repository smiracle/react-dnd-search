interface DescriptionPropertyProps {
  data: any;
}

const DescriptionProperty: React.FC<DescriptionPropertyProps> = (props) => {
  return (
    props.data && <div dangerouslySetInnerHTML={{ __html: props.data }}></div>
  );
};

export default DescriptionProperty;
