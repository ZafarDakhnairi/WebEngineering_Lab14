import { useState } from "react";

function ProfileEditor() {
    const [profile, setProfile] = useState({
        name: "Ali",
        age: 22,
    });

    return (
        <div>
            <h2>Profile Editor</h2>
            
            <p>Name: {profile.name}</p>
            <p>Age: {profile.age}</p>
            
            <input
                type="text"
                placeholder="Enter name"
                value={profile.name}
                onChange={(e) =>
                    setProfile({
                        ...profile,
                        name: e.target.value,
                    })
                }
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter age"
                value={profile.age}
                onChange={(e) =>
                    setProfile({
                        ...profile,
                        age: Number(e.target.value),
                    })
                }
            />
        </div>
    );
}

export default ProfileEditor;
