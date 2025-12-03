import { Link } from 'react-router';

const ResumeCard: () => Element = () => {
    return (
        <Link to='/resume/${resume.id}'>ResumeCard</Link>
    )
}

export default ResumeCard
