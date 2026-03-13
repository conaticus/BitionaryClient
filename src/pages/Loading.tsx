import Spinner from "../ui/Spinner";

export default function Loading() {
    return (
        <div className="flex justify-center mt-12">
            <Spinner size="xl" />
        </div>
    );
}
