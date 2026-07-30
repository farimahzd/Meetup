import { useNavigate } from "react-router";
import NewMeetupForm from "../../components/layout/NewMeetupForm/NewMeetupForm";


export default function NewMeetupPage() {
  const navigate = useNavigate();
  function addMeetupHandle(meetupData){
fetch(
  "https://6a67881c157beab892d38854.mockapi.io/user",
  {
    method:"POST",
    body:JSON.stringify(meetupData),
    headers:{
      'Content-Type':'application/json'
    },
  }
).then(()=>{
  navigate("/");
})
.catch((err) => {
  console.log(err);
});
  }
  return (
    <section>
      <h1>Add New Meetup</h1>
      <NewMeetupForm onAddMeetup={addMeetupHandle} />
     
    </section>
  );
}