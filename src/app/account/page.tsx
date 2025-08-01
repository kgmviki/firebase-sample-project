import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function AccountPage() {
  return (
    <>
    <Header/>
    <main className="container mx-auto max-w-4xl px-4 py-12 md:px-6 lg:py-16">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">My Account</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your account information, orders, and preferences.
          </p>
        </div>
        <Separator/>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Order History</CardTitle>
            <CardDescription>View your past orders and their status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <p>You have no recent orders.</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Profile Information</CardTitle>
            <CardDescription>Update your personal details.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="text-center text-muted-foreground py-8">
              <p>Profile information will be displayed here.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
    <Footer/>
    </>
  );
}
