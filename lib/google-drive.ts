declare global {
    interface Window {
        gapi: {
            load: (
                api: string,
                options: { callback: () => void }
            ) => void;
        };
        google: {
            picker: {
                PickerBuilder: new () => PickerBuilder;
                // Keep the builder's fluent methods chainable.
                // The interface is declared below the picker namespace.
                DocsView: new () => {
                    setIncludeFolders: (includeFolders: boolean) => unknown;
                    setMimeTypes: (mimeTypes: string) => unknown;
                };
                Action: {
                    PICKED: string;
                    CANCEL: string;
                };
            };
        };
    }

    interface PickerBuilder {
        addView: (view: unknown) => PickerBuilder;
        setOAuthToken: (token: string) => PickerBuilder;
        setCallback: (callback: (data: PickerResponse) => void) => PickerBuilder;
        build: () => { setVisible: (visible: boolean) => void };
    }

    interface PickerResponse {
        action: string;
        docs?: Array<{ id: string }>;
    }
}

export async function openGoogleDrivePicker(): Promise<string | null> {
    return new Promise((resolve) => {
        const load = () => {
            window.gapi.load("picker", {
                callback: () => {
                    const view = new window.google.picker.DocsView();
                    view.setIncludeFolders(false);
                    view.setMimeTypes("image/png,image/jpeg,image/webp");

                    const picker = new window.google.picker.PickerBuilder()
                        .addView(view)
                        .setOAuthToken(process.env.NEXT_PUBLIC_GOOGLE_ACCESS_TOKEN!)
                        .setCallback((data) => {
                            if (data.action === window.google.picker.Action.PICKED) {
                                const fileId = data.docs?.[0]?.id;
                                resolve(fileId ? `https://drive.google.com/uc?export=view&id=${fileId}` : null);
                            } else if (data.action === window.google.picker.Action.CANCEL) {
                                resolve(null);
                            }
                        })
                        .build();

                    picker.setVisible(true);
                },
            });
        };

        if (window.gapi) load();
        else {
            const script = document.createElement("script");
            script.src = "https://apis.google.com/js/api.js";
            script.onload = load;
            document.body.appendChild(script);
        }
    });
}