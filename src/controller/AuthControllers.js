import Users from "../model/UserSchema.js";

const adduser = async (req, res) => {
    console.log("req.body -->", req.body);  //create user

    try {
        const user = new Users(req.body);
        const data = await user.save()   //user data save  in database
        console.log(data);


        res.json({
            status: true,
            message: "user created successfully ",
            user: data,
        });
    }
    catch (error) {
        console.log("error in creating user --->", error);

        res.json({
            status: false,
            message: error.message,
        });
    };
}
    const allUsers = async (req, res) => {

        try {
            // all user data
            const user = await Users.find();
            // const user = await Users.find({ name: "Khansa" })   //for specific user 

            res.json({
                status: true,
                message: "user fetched successfully",
                data: user,

            });
            console.log(user);
        }
        catch (error) {
            console.log("error in feteching user ---->", error.message);


            res.json({
                status: false,
                message: error.message,
            });
        }
    };


    const getUser = async (req, res) => {   // getuser with findById

        try {
            //all data
            const { id } = req.params;
            const user = await Users.findById(id);
            if (user === null) {
                console.log("check  user");   //user na mily tou show null ki jaga user not found


                return res.json({
                    status: false,
                    message: "connot find user",
                });
            }

            res.json({
                status: true,
                message: "user fetched successfully",
                data: user,
            });

            console.log(user);
        }
        catch (error) {
            console.log("error in fetching user  --->", error.message);

            res.json({
                status: false,
                message: error.message,
            });

        }
    };


    //   update user 
    const updateUser = async (req, res) => {

        try {
            // all data 
            const { id } = req.params;
            console.log("req.body --->", req.body);

            const user = await Users.findByIdUpdate(id, req.body, { new: true });


            console.log("data after updating ----->", user);

            res.json({
                status: true,
                message: "user updated successfully ",
                updatedData: user,
            });
            console.log(user)

        }

        catch (error) {
            console.log("error in updating user -->", error.message);

            res.json({
                status: false,
                message: error.message
            });

        }
    };


    // delete user form database
    const deleteUser = async (req, res) => {

        try {
            //  all data of user 
            const { id } = req.params;
            const user = await Users.findByIddelete(id);
            console.log("data after delete ----> ", user);


            res.json({
                status: true,
                message: "user deleted successfully",
            });

            console.log(user)
        }
        catch (error) {
            console.log("error in deleting --->", error.message);

            res.json({
                status: false,
                message: error.message,
            });

        }
    };

    //  login user
    const loginUser = async (req,res)  => {
    try {
        const { email, password } = req.body;    // destructing  email and password
        if (!email || !password) {
            return res.json({
                status: true,
                message: "all fields are requied",
            });
        }

        const user = await Users.findOne({ email: email });  // key and value
        console.log("data of login user --->", user);

        if (user == null) {
            return res.json({
                status: true,
                message: "cannot find user",
            });
        }

        if (user.password != password) {
            return res.josn({
                status: true,
                message: "invalid credentials",
            });
        }

        res.json({
            status: true,
            message: "user login successfully",
        });
        console.log("login data --->", user);

    }
    catch (error) {
        console.log("error in login user ---> ", error.message)

        res.json({
            status: false,
            message: error.message,
        })
    }

};
export {  adduser , allUsers, deleteUser, getUser, loginUser, updateUser};