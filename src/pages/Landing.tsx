import {
    faFileLines,
    faGraduationCap,
    faNetworkWired,
    faPlus,
} from "@fortawesome/free-solid-svg-icons";
import FeatureCard from "../components/FeatureCard";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

export default function Landing() {
    return (
        <>
            <div className="grid-bg"></div>

            <div className="text-center mb-80">
                <h1 className="text-6xl font-semibold mb-4 pt-40">
                    Become a{" "}
                    <span className="text-primary">Software Engineer</span>
                </h1>
                <h5 className="text-4xl font-light mb-8">
                    We acquire modern learning strategies,
                    <br />
                    to help you master software engineering
                </h5>

                <div className="space-x-4">
                    <Button to="/courses" variant="primary" size="xl">
                        Free Courses
                    </Button>
                    <Button variant="secondary" size="xl">
                        Code Reviews
                    </Button>
                </div>
            </div>

            <div className="bg-background-light px-72 py-24 flex flex-wrap justify-around space-y-24">
                <FeatureCard title="Interactive Courses" icon={faGraduationCap}>
                    Partake in a variety of carefully crafted courses, desgined
                    to take you from complete beginner to achieving your
                    end-goal.{" "}
                    <Link to="/" className="text-primary">
                        Learn more.
                    </Link>
                </FeatureCard>

                <FeatureCard title="Code Reviews" icon={faFileLines}>
                    Get your code reviewed by other members of the community and
                    take a step forward to writing production-level code and
                    well optmised programs.{" "}
                    <Link to="/" className="text-primary">
                        Learn more.
                    </Link>
                </FeatureCard>

                <FeatureCard title="Experience System" icon={faPlus}>
                    Our experience system gives every user the chance to unlock
                    every course without spending a penny. By contributing to
                    the community you can gain experience to unlock our courses
                    for free.{" "}
                    <Link to="/" className="text-primary">
                        Learn more.
                    </Link>
                </FeatureCard>

                <FeatureCard
                    title="Programming Resources"
                    icon={faNetworkWired}
                >
                    Get access to a huge collection of free programming
                    resources for your chosen language. This allows for you to
                    pick reputable resources voiced by the community.{" "}
                    <Link to="/" className="text-primary">
                        Learn more.
                    </Link>
                </FeatureCard>
            </div>
        </>
    );
}
