import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Contact Page</h1>
      <p>Thông tin liên hệ của bạn.</p>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Thẻ mẫu 1 */}
        <Card className="bg-red-50 hover:bg-red-100 transition-colors transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
          <CardHeader>
            <CardTitle>Tiêu đề Thẻ 1</CardTitle>
          </CardHeader>
          <CardContent>
            <p>FaceBook</p>
            <Link href="https://www.facebook.com/thanh.tungg.638184/" className="text-blue-500 hover:underline">
              FB của tôi
            </Link>
          </CardContent>
        </Card>

        {/* Thẻ mẫu 2 */}
        <Card className="bg-blue-50 hover:bg-blue-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
          <CardHeader>
            <CardTitle>GitHub</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Đây là nội dung cho thẻ thứ hai.</p>
            <Link href="https://github.com/thanhtung111205" className="text-blue-500 hover:underline">
              GitHub của tôi
            </Link>
          </CardContent>
        </Card>

        {/* Thẻ mẫu 3 với một nút */}
        <Card className="bg-green-50 hover:bg-green-100 transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Thẻ này chuyển sang trang about</p>
            <Link href="/about">
              <Button>Nhấn vào tôi</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}