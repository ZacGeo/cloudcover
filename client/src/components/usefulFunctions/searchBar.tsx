import { fetchData } from "../../pages/welcome";
import React, { FormEvent, useState } from "react";

export default function SearchBar({
    onLocation
}: {
    onLocation: (data: { data: any, location: string }) => void | Promise<void>;
}) {
    const [searchData, setSearchData] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchData(e.currentTarget.value);
        setError('');
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const location = searchData.trim();
        if (!location) {
            setError('Enter a city to search.');
            return;
        }

        setLoading(true);
        setError('');
        try {
            const weatherData = await fetchData(location);
            if (weatherData) {
                await onLocation({ data: { ...weatherData, locationData: location }, location });
            } else {
                setError('Location not found. Try another city.');
            }
        } catch (submitError) {
            console.error('Unable to search for weather.', submitError);
            setError('Weather could not be loaded. Please try again.');
        } finally {
            setLoading(false);
        }
    }


    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <svg className="search-icon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4.3 4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
                type="text"
                placeholder="Search another city"
                aria-label="Search for a city"
                className="search-field"
                value={searchData}
                onChange={handleInputChange}
            />
            <button type="submit" className="search-button" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
            </button>
            {error && <div className="search-error" role="alert">{error}</div>}
        </form>
    );
}