import { useParams } from 'react-router';

function SeriesDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>Series Details</h1>
      <p>Series ID: {id}</p>
    </div>
  );
}

export default SeriesDetails;
