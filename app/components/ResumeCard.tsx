import React from 'react';
import { Link } from "react-router-dom";
import ScoreCircle from "~/components/ScoreCircle";

const ResumeCard = ({
                        resume: { id, companyName, jobTitle, feedback, imagePath },
                    }: {
    resume: Resume;
}) => {
    return (
        <Link
            to={`/resume/${id}`}
            className="resume-card animate-in fade-in duration p-4"
        >
            <div className="resume-card-header flex items-center justify-between mb-3">
                <div className="flex flex-col gap-1">
                    <h2 className="text-sm font-bold break-all text-black">
                        {companyName}
                    </h2>
                    <h3 className="text-xs break-all text-gray-500">
                        {jobTitle}
                    </h3>
                </div>

                <div className="flex-shrink-0 scale-90">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            <div className="gradient-border animate-in fade-in duration-1000">
                <img
                    src={imagePath}
                    alt="resume"
                    className="w-full h-[220px] object-cover object-top rounded-md"
                />
            </div>
        </Link>
    );
};

export default ResumeCard;
