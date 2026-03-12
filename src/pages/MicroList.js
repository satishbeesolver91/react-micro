import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { pageKeys } from "../site-data";

const MicroList = () => {
  return (
    <>
      <Helmet>
        <title>ABC Company</title>
      </Helmet>
      <div className="button-group">
        {pageKeys.map((page) => (
          <Link key={page} to={`/${page}`} className="button w-button">
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </Link>
        ))}
      </div>
    </>
  );
};

export default MicroList;
