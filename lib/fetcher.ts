export async function apiFetch<T>(
    input: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${process.env.API_URL}${input}`

    const res = await fetch(
        url,
        {
            ...options,
        }
    )

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(`API Error: ${res.status} ${msg}`);
    }

    return res.json() as Promise<T>
}