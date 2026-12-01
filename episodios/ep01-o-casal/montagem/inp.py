import cv2, numpy as np, sys
def limpa(im):
    y0,y1,x0,x1=880,1010,120,600
    roi=im[y0:y1,x0:x1]
    hsv=cv2.cvtColor(roi,cv2.COLOR_BGR2HSV)
    m=((hsv[...,2]>228)&(hsv[...,1]<40)).astype(np.uint8)*255
    # remove blobs grandes (chão claro): manter só traços finos
    op=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
    m=cv2.subtract(m,cv2.dilate(op,np.ones((5,5),np.uint8)))
    if m.sum()<255*40: return im
    m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    roi2=cv2.inpaint(roi,m,5,cv2.INPAINT_TELEA)
    out=im.copy(); out[y0:y1,x0:x1]=roi2; return out
if __name__=='__main__':
    for a,b in zip(sys.argv[1::2],sys.argv[2::2]): cv2.imwrite(b,limpa(cv2.imread(a)))
